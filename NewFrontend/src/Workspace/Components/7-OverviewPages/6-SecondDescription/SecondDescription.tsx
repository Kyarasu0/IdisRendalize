import styles from "./SecondDescription.module.css";
import { SlantedFrame } from "../../1-Atoms/UI/SlantedFrame/SlantedFrame";

export const SecondDescription = () => {
    return (
        <div className={styles.container}>
            {/* 1. Introductionセクションタイトル */}
            <SlantedFrame
                color="var(--cyan)"
                backgroundColor="var(--cyan_opWeak)"
                className={styles.introductionTitle}
            >
                <span className={styles.title}>Background</span>
            </SlantedFrame>

            {/* 2. 本文エリア */}
            <div className={styles.content}>
                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>背景(なぜ作ったのか)</h3>
                    <p className={styles.agendaItemDesc}>
                        1. もっと簡単に<span className={styles.marker}>セキュリティの見通し(全体的な雰囲気)</span>を知りたい。<br /><br />
                        2. <span className={styles.marker}>法律に縛られない</span>自由な攻防環境が欲しかった。
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>目的(課題解決)</h3>
                    <p className={styles.agendaItemDesc}>
                        1. 利用者にとって、<span className={styles.marker}>セキュリティを勉強するきっかけ</span>にしてほしいことや、
                        <span className={styles.marker}>ハッカー目線を身に着けてもらうこと</span>が目的。(セキュリティの勉強を視野に入れてない人)<br /><br />
                        2. サイバー攻撃の<span className={styles.marker}>外部的な挙動</span>と
                        <span className={styles.marker}>その名称</span>を知ってもらい、いざ勉強するときにその攻撃を<span className={styles.marker}>イメージしやすくする</span>ことが目的。(セキュリティの勉強を視野に入れている人)
                    </p>
                </div>

                <div className={styles.agendaItem}>
                    <h3 className={styles.agendaItemTitle}>目的(新体験)</h3>
                    <p className={styles.agendaItemDesc}>
                        1. まるで自分が
                        <span className={styles.marker}>映画に出てくるハッカー</span>になったような、あるいは周りの人からそんなハッカーだと思われるような体験を作りたかった。
                        <span className={styles.marker}>(自己高揚感)</span><br /><br />
                        2. プレイヤー同士の心理的な駆け引きによって生まれる
                        <span className={styles.marker}>緊張感</span>や、選択した戦略が成立することへの
                        <span className={styles.marker}>納得感</span>など、多様な体験を作りたかった。
                        <span className={styles.marker}>(感情起伏)</span>
                    </p>
                </div>
            </div>
        </div>
    );
}