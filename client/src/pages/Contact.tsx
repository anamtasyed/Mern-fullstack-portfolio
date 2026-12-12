import { useState, type FormEvent, type ChangeEvent } from "react";
import api from "../services/api";
import "./pages.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState("");

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus("");
        try {
            await api.post("/contacts", {
                ...formData,
                subject: "Portfolio website message",
                phone: ""
            });
            setStatus("Your message has been sent.");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            setStatus(error instanceof Error ? error.message : "Unable to send your message.");
        }
    }

    return (
        <section className="page-section">
            <div className="section-header">
                <h1>Contact Me</h1>
            </div>
            <div className="contact-container">
                <div className="contact-info">
                    <h2>Let's Connect</h2>
                    <p>I would love to hear from you. Feel free to reach out if you have any questions, opportunities, or would like to connect. </p>
                    <p>
                        <strong>Email:</strong> saziz43@my.centennialcollege.ca
                    </p>
                    <p>
                        <strong>Location:</strong> Toronto, Ontario, Canada
                    </p>
                </div>
                <div className="contact-form">
                    <h2>Send Me a Message</h2>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name">Name</label>
                        <input type="text"
                               id="name"
                               name="name"
                               placeholder="Enter your name"
                               value={formData.name}
                               onChange={handleChange}
                               required
                            />
                        <label htmlFor="email">Email</label>
                        <input type="email"
                               id="email"
                               name="email"
                               placeholder="Enter your email"
                               value={formData.email}
                               onChange={handleChange}
                               required
                            />
                        <label htmlFor="message">Message</label>
                        <textarea id="message" 
                                  name="message"
                                  rows={5}
                                  placeholder="Enter your message"
                                  value={formData.message}
                                  onChange={handleChange}
                                  required
                        ></textarea>
                        <button type="submit">Send Message</button>
                        {status && <p className="form-status">{status}</p>}

                    </form>
                </div>
            </div>
        </section>
    );
}
export default Contact;