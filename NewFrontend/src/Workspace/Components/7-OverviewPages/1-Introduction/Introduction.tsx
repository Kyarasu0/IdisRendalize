// ====================================================
// Components/5-Pages/1-Introduction/Introduction.tsx
// ====================================================

// 他のコンポーネントをインポート
import { LogoAll } from "./../../3-Organisms/UI/LogoAll/LogoAll";
// デザインに関連するファイルをインポート
import styles from "./Introduction.module.css";

export const Introduction = () => {
    return (
        <div className={styles.container}>
            {/* ロゴマーク */}
            <div className={styles.logoWrapper}>
                <LogoAll size="lg" type="vertical"/>
            </div>

            {/* 三角ジャンプ */}
            <div className={styles.bounceArrow}>▼</div>
        </div>
    );
}