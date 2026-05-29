import styles from "./Sharp3.module.css";
import { SlantedFrame } from "../../1-Atoms/UI/SlantedFrame/SlantedFrame";

export const Sharp3 = () => {
    return (
        <div className={styles.container}>
            {/* 1. Introductionセクションタイトル */}
            <SlantedFrame
                color="var(--cyan)"
                backgroundColor="var(--cyan_opWeak)"
                className={styles.introductionTitle}
            >
                <span className={styles.title}>History - Idisclosure#3</span>
            </SlantedFrame>

            {/* 2. 本文エリア */}
            <div className={styles.content}>
                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>状況詳細</h3>
                    <p className={styles.agendaItemDesc}>
                        ハッカソン詳細: 2/10(火)~5/30(土) 個人開発<br />
                        チームメンバー: Kyarasu<br />
                        進捗状況: 完成間近<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>役割</h3>
                    <p className={styles.agendaItemDesc}>
                        Kyarasu: ファイル設計の改善、100ファイルを超える全プログラムの作成、デザイン考案、紹介Web(Rendalize)作成<br />
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>工夫点</h3>
                    <p className={styles.agendaItemDesc}>
                        1. <span className={styles.marker}>ロゴ運用</span>の試み(Logoコンポーネントでの形式切り替え、アイソレーションエリアの確保)<br />
                        2. <span className={styles.marker}>色彩パレット運用</span>(使用する色を1ファイルに集約、類似色相配色や同一トーン配色を利用)<br />
                        3. フォントパレット運用(使用するフォントを1ファイルに集約)<br />
                        4. <span className={styles.marker}>DNSをモチーフにした</span>フロントページ管理(App.tsxからリクエスト、Registryファイルでパスに変換、実際にコンポーネントを取得)<br />
                        5. <span className={styles.marker}>アトミックデザイン</span>をリスペクトしたファイル構成<br />
                        6. かつての<span className={styles.marker}>FBの改善</span>(戻るボタンの実装やPC/Serverの色覚的区別、初学者向けの説明など)<br />
                        7. <span className={styles.marker}>Rendalize</span>や<span className={styles.marker}>HyakkiYako</span>との互換性(Coming soon...)<br />
                    </p>
                </div>
            </div>
        </div>
    );
}