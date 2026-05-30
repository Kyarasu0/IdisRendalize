import styles from "./Focused3.module.css";

export const Focused3 = () => {
    const items = [
        // {
        //     id: 1,
        //     title: "工夫点1 - 戦略の多様化",
        //     content: (
        //         <>
        //             <span className={styles.marker}>1. 勝利条件の分散化</span><br />
        //             勝利条件を複数用意することで、プレイヤーごとに異なる戦略を成立させられるよう設計しました。単一の攻略法に依存しない構造にすることで、敗北した際にも「その手があったのか」と感じられるような発見や納得感を生み出すことを意識しています。<br /><br />
        //             <span className={styles.marker}>2. 勝利過程での自由度(計画カスタマイズ性)の強化</span><br />
        //             プレイヤーには平等に時間やアイテム購入の機会、攻撃のチャンスなどが与えられます。その限られた条件の中で、どこにどれだけ時間や資源を投入するかを自ら考え、計画を立てながら進行できるようにすることで、戦略性と主体性を高めています。
        //         </>
        //     )
        // },
        // {
        //     id: 2,
        //     title: "工夫点2 - 安定排除による緊張感",
        //     content: (
        //         <>
        //             <span className={styles.marker}>3. 心理戦要素の導入</span><br />
        //             人は本能的に安定を求める傾向がありますが、本作ではアイテム購入時にフィッシング要素を導入するなど、情報の真偽が常に揺らぐ環境を意図的に作り出しています。これにより、先の読めない不安定さと緊迫感を維持し、心理戦としての面白さを強調しています。<br /><br />
        //             <span className={styles.marker}>4. 報酬とリスク</span><br />
        //             アイテム購入時の通信履歴からIPアドレスが特定される可能性があるほか、勝利に直結するゲーム内通貨を消費してアイテムを購入する必要があるなど、優位に立つ行動には必ず相応のリスクを伴うよう設計しています。強力な選択肢に明確な代償を設けることで、万能な一手が存在しない駆け引きを実現しています。
        //         </>
        //     )
        // },
        {
            id: 3,
            title: "工夫点3 - 飽きさせないための設計",
            content: (
                <>
                    <p>
                    <span className={styles.marker}>5. 終了の可視化</span><br />
                    ゲームが無制限に長引かないようにし、
                    SNSサイトで順次、情報を開示していくなどして、
                    <span className={styles.red_marker}>時間経過とともに自然と決着へ向かいやすくなる設計</span>
                    を取り入れています。
                    </p><br /><br />
                    <p>
                    <span className={styles.marker}>6. 時間の配慮</span><br />
                    1ゲームが過度に長時間化しないよう調整することで、
                    <span className={styles.red_marker}>複数回プレイしやすいテンポ感</span>
                    を重視しています。過去の制作経験から、集中力やリピート率低下の反省を活かしました。
                    </p>
                </>
            )
        }
    ];

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {items.map((item) => (
                    <div 
                        key={item.id} 
                        className={`${styles.agendaItem} ${styles.active}`}
                    >
                        <h3 className={styles.agendaItemTitle}>{item.title}</h3>
                        {/* 常時レンダリングし、CSSで表示・非表示を制御 */}
                        <p className={styles.agendaItemDesc}>{item.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}