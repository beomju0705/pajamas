import React, { useState, useRef } from "react";

const itemsData = ["치킨", "피자", "삼겹살", "햄버거", "초밥", "족발"];

const Man = () => {
    const [items] = useState(itemsData);
    const [selected, setSelected] = useState(null);
    const [spinning, setSpinning] = useState(false);

    const rouletteRef = useRef(null);

    const spin = () => {
        if (spinning) return;

        setSelected(null);
        setSpinning(true);

        const randomIndex = Math.floor(Math.random() * items.length);
        const rotateDeg = 360 * 8 + (360 / items.length) * randomIndex;

        rouletteRef.current.style.transition = "transform 3s cubic-bezier(.2, .75, .35, 1.2)";
        rouletteRef.current.style.transform = `rotate(${rotateDeg}deg)`;

        setTimeout(() => {
            setSelected(items[randomIndex]);
            setSpinning(false);
        }, 3000);
    };

    return (
        <div style={styles.wrapper}>
            <h2 style={styles.title}>룰렛</h2>

            {/* 🔥 아이템 리스트 */}
            <div style={styles.itemList}>
                {items.map((item, i) => (
                    <div key={i} style={styles.itemChip}>
                        {item}
                    </div>
                ))}
            </div>

            {/* 🔥 룰렛 영역 */}
            <div style={styles.rouletteWrapper}>
                <div style={styles.pointer} />

                <div ref={rouletteRef} style={{ ...styles.roulette, background: createRouletteBackground(items.length) }}>
                    {items.map((item, i) => (
                        <div
                            key={i}
                            style={{
                                ...styles.label,
                                transform: `rotate(${(360 / items.length) * i}deg)`,
                            }}
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            {/* 🔥 결과 */}
            {selected && (
                <div style={styles.resultBox}>
                    <span style={styles.resultLabel}>결과</span> {selected}
                </div>
            )}

            <button onClick={spin} style={styles.button}>
                {spinning ? "회전중..." : "돌리기"}
            </button>
        </div>
    );
};

/* 🎨 스타일 모음 (깔끔한 현대식 스타일) */
const styles = {
    wrapper: {
        textAlign: "center",
        padding: "30px",
        fontFamily: "Pretendard, sans-serif",
    },
    title: {
        fontSize: "28px",
        marginBottom: "25px",
        fontWeight: 700
    },
    itemList: {
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        flexWrap: "wrap",
        marginBottom: "25px",
    },
    itemChip: {
        padding: "8px 14px",
        borderRadius: "12px",
        background: "#f1f1f5",
        fontSize: "16px",
        border: "1px solid #ddd",
    },
    rouletteWrapper: {
        position: "relative",
        width: "330px",
        height: "330px",
        margin: "0 auto 30px auto",
    },
    pointer: {
        position: "absolute",
        top: "-10px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "0",
        height: "0",
        borderLeft: "12px solid transparent",
        borderRight: "12px solid transparent",
        borderBottom: "22px solid #ff3b3b",
        zIndex: 2,
    },
    roulette: {
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        border: "6px solid #444",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 3s ease-out",
    },
    label: {
        position: "absolute",
        left: "50%",
        transformOrigin: "0 0",
        fontSize: "15px",
        fontWeight: 600,
    },
    resultBox: {
        padding: "15px 20px",
        fontSize: "22px",
        fontWeight: 700,
        background: "#fff7dd",
        borderRadius: "12px",
        marginBottom: "20px",
        display: "inline-block",
        border: "1px solid #ffda77",
    },
    resultLabel: {
        fontSize: "15px",
        marginRight: "8px",
        color: "#aa8b00",
    },
    button: {
        padding: "12px 25px",
        fontSize: "18px",
        fontWeight: 600,
        background: "#4A8FFF",
        color: "#fff",
        border: "none",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "0.2s",
    },
};

/* 🎨 조각 디자인을 자동 생성하는 함수 */
const createRouletteBackground = (count) => {
    const colors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#fab1a0"];
    const angle = 360 / count;
    let gradient = "";

    for (let i = 0; i < count; i++) {
        const color = colors[i % colors.length];
        gradient += `${color} ${angle * i}deg ${angle * (i + 1)}deg, `;
    }

    return `conic-gradient(${gradient.slice(0, -2)})`;
};

export default Man;
