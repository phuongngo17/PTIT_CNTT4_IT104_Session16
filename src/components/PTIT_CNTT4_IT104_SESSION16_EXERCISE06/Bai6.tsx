import React, { Component } from "react";

type State = {
    isDarkMode: boolean;
};

export default class Bai06 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            isDarkMode: false,
        };
    }

    toggleTheme = () => {
        this.setState({ isDarkMode: !this.state.isDarkMode });
    };

    render() {
        const { isDarkMode } = this.state;

        const containerStyle: React.CSSProperties = {
            background: isDarkMode ? "#1a1a1a" : "#fff",
            color: isDarkMode ? "#fff" : "#000",
            border: `1px solid ${isDarkMode ? "#333" : "#ddd"}`,
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
            transition: "0.3s",
        };

        const buttonStyle: React.CSSProperties = {
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            background: isDarkMode ? "#f97316" : "#2563eb",
            color: "#fff",
            fontWeight: "bold",
        };

        return (
            <div style={containerStyle}>
                <h2>{isDarkMode ? " Dark Mode" : " Light Mode"}</h2>
                <button style={buttonStyle} onClick={this.toggleTheme}>
                    {isDarkMode ? "Chuyển sang Sáng" : "Chuyển sang Tối"}
                </button>
            </div>
        );
    }
}
