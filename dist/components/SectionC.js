import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import classes from "./SectionC.module.css";
const SectionC = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        country: "Brasil",
        city: "Natal",
        referralCode: "",
        ownCar: false,
        carTypes: [],
    });
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        if (type === "checkbox") {
            if (name === "ownCar") {
                setFormData((prevState) => ({
                    ...prevState,
                    ownCar: e.target.checked,
                }));
            }
            else {
                const carType = value;
                setFormData((prevState) => {
                    const newCarTypes = e.target.checked
                        ? [...prevState.carTypes, carType]
                        : prevState.carTypes.filter((type) => type !== carType);
                    return { ...prevState, carTypes: newCarTypes };
                });
            }
        }
        else {
            setFormData((prevState) => ({
                ...prevState,
                [name]: value,
            }));
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("handlesubmit chamado AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
        try {
            const response = await fetch("http://localhost:5000/api/submit-form", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                console.log("Data submitted successfully");
            }
            else {
                console.error("Error submitting data");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };
    return (_jsx("div", { children: _jsx("section", { children: _jsxs("div", { className: classes.sectionC, children: [_jsxs("div", { className: classes.texto, children: [_jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Popup+image.svg", alt: "" }), _jsxs("div", { children: [_jsx("h1", { children: "Drive with MyRide" }), _jsx("h2", { children: "Register as a driver using the form below. Our team will assess and get back to you within 48 hours." })] })] }), _jsxs("form", { onSubmit: handleSubmit, className: classes.formulario, children: [_jsxs("div", { className: classes.nome, children: [_jsx("input", { type: "text", name: "firstName", placeholder: "First Name", value: formData.firstName, onChange: handleChange }), _jsx("input", { type: "text", name: "lastName", placeholder: "Last Name", value: formData.lastName, onChange: handleChange })] }), _jsx("div", { className: classes.ea, children: _jsx("input", { type: "email", name: "email", placeholder: "Email Address", value: formData.email, onChange: handleChange }) }), _jsxs("label", { htmlFor: "", className: classes.country, children: [_jsx("p", { children: "Country" }), _jsxs("select", { name: "country", value: formData.country, onChange: handleChange, children: [_jsx("option", { value: "Brasil", children: "Brasil" }), _jsx("option", { value: "Spain", children: "Spain" }), _jsx("option", { value: "USA", children: "USA" })] })] }), _jsxs("select", { name: "city", value: formData.city, onChange: handleChange, children: [_jsx("option", { value: "Natal", children: "Natal" }), _jsx("option", { value: "Recife", children: "Recife" })] }), _jsx("div", { className: classes.ea, children: _jsx("input", { type: "text", name: "referralCode", placeholder: "Referral Code", value: formData.referralCode, onChange: handleChange }) }), _jsxs("div", { className: classes.check, children: [_jsx("p", { children: "I drive my own car" }), _jsxs("label", { className: classes.switch, children: [_jsx("input", { type: "checkbox", name: "ownCar", checked: formData.ownCar, onChange: handleChange }), _jsx("span", { className: classes.slider })] })] }), _jsx("p", { children: "Select your car type" }), _jsxs("div", { className: classes.checkboxCont, children: [_jsxs("label", { className: classes.checkboxLabel, children: [_jsx("input", { type: "checkbox", name: "carType", value: "Luxury Car", checked: formData.carTypes.includes("Luxury Car"), onChange: handleChange }), _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Vector.svg", alt: "Imagem 1", className: classes.checkboxImg }), _jsx("p", { children: "Luxury Car" })] }), _jsxs("label", { className: classes.checkboxLabel, children: [_jsx("input", { type: "checkbox", name: "carType", value: "Semi Luxury", checked: formData.carTypes.includes("Semi Luxury"), onChange: handleChange }), _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(4).svg", alt: "Imagem 2", className: classes.checkboxImg }), _jsx("p", { children: "Semi Luxury" })] }), _jsxs("label", { className: classes.checkboxLabel, children: [_jsx("input", { type: "checkbox", name: "carType", value: "SUV/Van", checked: formData.carTypes.includes("SUV/Van"), onChange: handleChange }), _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(5).svg", alt: "Imagem 3", className: classes.checkboxImg }), _jsx("p", { children: "SUV/Van" })] }), _jsxs("label", { className: classes.checkboxLabel, children: [_jsx("input", { type: "checkbox", name: "carType", value: "Sedan", checked: formData.carTypes.includes("Sedan"), onChange: handleChange }), _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(6).svg", alt: "Imagem 4", className: classes.checkboxImg }), _jsx("p", { children: "Sedan" })] })] }), _jsx("button", { type: "submit", children: "Submit" })] })] }) }) }));
};
export default SectionC;
