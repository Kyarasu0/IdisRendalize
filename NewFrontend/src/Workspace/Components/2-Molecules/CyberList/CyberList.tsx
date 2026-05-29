// ==================================================================
// Components/2-Molecules/CyberList/CyberList.tsx
// ==================================================================

import styles from "./CyberList.module.css";

// ==================================================
// 1件分の型
// ==================================================
type RuleItem = {
  id: string;
  label: string;
  description?: string;
  valid: boolean;
  value?: string | number;
  onClick?: (id: string) => void;
};

// ==================================================
// Props
// ==================================================
type Props = {
  items: RuleItem[];
  mode?: "list" | "button";
  // 空でも使えるように任意
  className?: string;
};

// ==================================================
// CyberList
// ==================================================
export function CyberList({
  items,
  mode = "list",
  className = "",
}: Props) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {/* 配列を自動でリスト化 */}
      {items.map((item) => {
        // 描画タグ切り替え
        const Component = mode === "button" ? "button" : "li";

        return (
          <Component
            key={item.id}
            className={item.valid ? styles.ok : styles.ng}
            onClick={() => {
              item.onClick?.(item.id);
            }}
          >
            <div className={styles.left}>
              <span className={styles.label}>
                {item.label}
              </span>

              {item.description && (
                <span className={styles.description}>
                  {item.description}
                </span>
              )}
            </div>

            {item.value !== undefined && (
              <span className={styles.value}>
                + {item.value}
              </span>
            )}
          </Component>
        )
      })}
    </ul>
  );
}