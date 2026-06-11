import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  if (percent >= 100) {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => {
        setIsLoaded(true);
      }, 800);
    }, 400);
  }

  useEffect(() => {
    if (isLoaded) {
      import("./utils/initialFX").then((module) => {
        setClicked(true);
        setTimeout(() => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        }, 600);
      }).catch((error) => {
        console.error("Failed to load initialFX:", error);
        setIsLoading(false);
      });
    }
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          RB
        </a>
        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(24)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> Full Stack Developer</span>
            <span> AWS Cloud Expert</span>
            <span> React Developer</span>
            <span> Flask Developer</span>
            <span> Full Stack Developer</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

interface ProgressReturn {
  loaded: () => Promise<number>;
  percent: number;
  clear: () => void;
}

export const setProgress = (setLoading: (value: number) => void): ProgressReturn => {
  let percent: number = 0;
  let interval: ReturnType<typeof setInterval> | null = null;

  interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 4);
      percent = Math.min(percent + rand, 100);
      setLoading(percent);
    } else {
      if (interval) clearInterval(interval);
      interval = setInterval(() => {
        percent = Math.min(percent + Math.round(Math.random()), 100);
        setLoading(percent);
        if (percent > 89) {
          if (interval) clearInterval(interval);
        }
      }, 1500);
    }
  }, 100);

  const clear = (): void => {
    if (interval) clearInterval(interval);
    setLoading(100);
  };

  const loaded = (): Promise<number> => {
    return new Promise<number>((resolve) => {
      if (interval) clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          if (interval) clearInterval(interval);
          resolve(percent);
        }
      }, 1);
    });
  };

  return { loaded, percent, clear };
};
