import { useState, useEffect } from "react";

const emptyForm = { name: "", age: "", class: "" };

const StudentForm = ({ initial, onSubmit, submitLabel = "Save" }) => {
    const [form, setForm] = useState(initial || emptyForm);

    // Only reset when actual values change, not every render
    useEffect(() => {
        if (initial) {
            setForm(initial);
        } else {
            setForm(emptyForm);
        }
    }, [initial?.name, initial?.age, initial?.class]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ ...form, age: Number(form.age) });
    };

    return (
        <form className="card" onSubmit={handleSubmit}>
            <label>
                Name
                <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
                Age
                <input type="number" name="age" value={form.age} onChange={handleChange} required min="1" />
            </label>
            <label>
                Class
                <input name="class" value={form.class} onChange={handleChange} required />
            </label>
            <button className="btn primary" type="submit">
                {submitLabel}
            </button>
        </form>
    );
};

export default StudentForm;
