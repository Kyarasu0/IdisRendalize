// 基本的な関数をインポート
import { BrowserRouter, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
// 各Registryをインポート
import { OverviewPagesRegistry } from "./Core/Registries/AxisRegistries/OverviewPagesRegistry";
import { BackgroundsRegistry } from "./Core/Registries/AxisRegistries/BackgroundsRegistry";
import { CursorsRegistry } from "./Core/Registries/AxisRegistries/CursorsRegistry";
import { AppearancesRegistry } from "./Core/Registries/AxisRegistries/AppearancesRegistry";
import { TransitionsRegistry } from "./Core/Registries/AxisRegistries/TransitionsRegistry";
// Contextをインポート
import { AppearanceContext } from "./Core/Contexts/AppearanceContext";
// ページ用のアウトラインをインポート
import { OverviewOutline } from "./Core/Outlines/AxisOutlines/OverviewOutline";
// デザインに関するファイルをインポート
import styles from "./App.module.css";

function Renderer({
  Transition,
}: {
  Transition: React.ElementType;
}) {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") ?? "web";

  switch (mode) {
    case "slide":
      return (
        <SlideRenderer
          Transition={Transition}
        />
      );

    default:
      return (
        <WebRenderer
          Transition={Transition}
        />
      );
  }
}

function WebRenderer({
  Transition,
}: {
  Transition: React.ElementType;
}) {
  return (
    <div style={{width: "100%", height: "100%"}}>
      {OverviewOutline.map((route) => {
        const Page = OverviewPagesRegistry[route.page];

        return (
          <section
            style={{width: "100%", height: "100%"}}
          >
            <Transition>
              <Page />
            </Transition>
          </section>
        );
      })}
    </div>
  );
}

function SlideRenderer({
  Transition,
}: {
  Transition: React.ElementType;
}) {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const pageIndex = Number(
    searchParams.get("page") ?? 0
  );

  const safePageIndex = Math.max(
    0,
    Math.min(
      pageIndex,
      OverviewOutline.length - 1
    )
  );

  const route = OverviewOutline[safePageIndex];

  const Page = OverviewPagesRegistry[route.page];

  const movePage = (delta: number) => {
    const next = pageIndex + delta;

    if (
      next < 0 ||
      next >= OverviewOutline.length
    ) {
      return;
    }

    setSearchParams({
      mode: "slide",
      page: String(next),
    });
  };

  // =============================
  // キーボード操作
  // =============================
  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
          movePage(1);
          break;

        case "ArrowLeft":
        case "ArrowUp":
          movePage(-1);
          break;
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [pageIndex]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <AnimatePresence mode="wait">
        <Transition key={pageIndex}>
          <Page />
        </Transition>
      </AnimatePresence>
    </div>
  );
}

// =============================
// App（最終形）
// =============================
export default function App() {
  // ここで全体の構造を操作する
  const Background = BackgroundsRegistry.MajorCyberBackground;
  const Cursor = CursorsRegistry.TapRipple;
  const Transition = TransitionsRegistry.FadeBlur;
  const Appearance = AppearancesRegistry.Consideration;

  // CSS設定(palette)
  const cssVars: Record<string, string> = {};
  for (const key in Appearance.palette) {
    const paletteTypedKey = key as keyof typeof Appearance.palette;
    const paletteValue = Appearance.palette[paletteTypedKey];
    cssVars[`--${key}`] = paletteValue;
  }

  // CSS設定(font)
  for (const key in Appearance.font) {
    const fontTypedKey = key as keyof typeof Appearance.font;
    const fontValue = Appearance.font[fontTypedKey];
    cssVars[`--${key}`] = fontValue;
  }

  return (
    <AppearanceContext.Provider value={Appearance}>
      <BrowserRouter>
        <div
          className={styles.app}
          style={{
            ...cssVars,
          } as React.CSSProperties }
        >
          <Background />
          <Cursor />
          <main className={styles.main}>
            {/* 子要素のwidth, heightを上手く効かせる */}
            {/* <AnimatedRoutes Transition={Transition} /> */}
            <Renderer Transition={Transition} />
          </main>

        </div>
      </BrowserRouter>
    </AppearanceContext.Provider>
  );
}