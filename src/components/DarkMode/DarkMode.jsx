    import React, { useEffect } from "react";
    import "./DarkMode.css";
    import Sun from "../../assets/Sun.svg";
    import Moon from "../../assets/Moon.svg";

    const DarkMode = () => {
    const setDarkTheme = () => {
        document.body.setAttribute("data-theme", "dark");
        localStorage.setItem("selectedTheme", "dark");
    };

    const setLightTheme = () => {
        document.body.setAttribute("data-theme", "light");
        localStorage.setItem("selectedTheme", "light");
    };

    const toggleTheme = (e) => {
        if (e.target.checked) {
        setDarkTheme();
        } else {
        setLightTheme();
        }
    };

    useEffect(() => {
        const selectedTheme = localStorage.getItem("selectedTheme");

        if (selectedTheme === "light") {
        setLightTheme();
        } else {
        setDarkTheme();
        }
    }, []);

    return (
        <div className="dark_mode">
        <input
            className="dark_mode_input"
            type="checkbox"
            id="darkmode-toggle"
            onChange={toggleTheme}
            defaultChecked={localStorage.getItem("selectedTheme") !== "light"}
        />

        <label className="dark_mode_label" htmlFor="darkmode-toggle">
            <img src={Sun} alt="Sun" />
            <img src={Moon} alt="Moon" />
        </label>
        </div>
    );
    };

    export default DarkMode;
