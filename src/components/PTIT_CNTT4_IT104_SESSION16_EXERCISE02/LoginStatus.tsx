import React, { Component } from "react";

type State = {
    isLoggedIn: boolean;
};

export default class LoginStatus extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            isLoggedIn: false,
        };
    }

    toggleLogin = () => {
        this.setState({
            isLoggedIn: !this.state.isLoggedIn,
        });
    };

    render() {
        const { isLoggedIn } = this.state;

        return (
            <div
                style={{
                    width: "400px",
                    margin: "20px auto",
                    padding: "20px",
                    borderRadius: "10px",
                    backgroundColor: "#f0f8ff",
                    textAlign: "center",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                }}
            >
                {isLoggedIn ? (
                    <h3 style={{ color: "black" }}>Xin chào, User!</h3>
                ) : (
                    <h3 style={{ color: "black" }}>
                        Vui lòng đăng nhập để tiếp tục.
                    </h3>
                )}

                <button
                    onClick={this.toggleLogin}
                    style={{
                        marginTop: "15px",
                        padding: "10px 20px",
                        fontSize: "16px",
                        borderRadius: "5px",
                        border: "none",
                        cursor: "pointer",
                        backgroundColor: "#007bff",
                        color: "white",
                    }}
                >
                    {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
                </button>
            </div>
        );
    }
}
