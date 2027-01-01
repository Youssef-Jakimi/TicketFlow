import React, { useEffect, useState } from "react";
import "./BackToTopBtn.css";
import Icon from "../../Icon";

const BackToTopBtn: React.FC = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = (): void => setVisible(window.scrollY > 300);
        window.addEventListener("scroll", onScroll);
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            type="button"
            className="back-to-top"
            aria-label="Revenir en haut"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            <Icon name="arrow-up" />
        </button>
    );
}
export default BackToTopBtn;