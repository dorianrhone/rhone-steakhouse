import React, { useState } from 'react';
import "./EditDialog.css";
import { API_BASE_URL } from '../../../config';

const EditDialog = (props) => {

    const [result, setResult] = useState("");
    const [prevSrc, setPrevSrc] = useState("http://localhost:3001/images/" + props.main_image);

    const uploadImage = (event) => {
        setPrevSrc(URL.createObjectURL(event.target.files[0]));
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Updating menu item...");

        const formData = new FormData(event.target);
        const response = await fetch(`${API_BASE_URL}/api/menu/${props.menuItem._id}`, {
            method: 'PUT',
            body: formData,
        });

        if(response.status === 200) {
            const updatedItem = await response.json();
            setResult("Menu item updated successfully.");
            props.closeDialog();
            props.updateMenuItem(updatedItem);
        } else {
            const errorMessage = await response.text();
            setResult(`Error updating menu item: ${errorMessage}`);
        }
    };

    return (
        <form id="edit-item-form" onSubmit={onSubmit}>
            <p>
                <label htmlFor="name">Name:</label>
                <input type="text" name="name" defaultValue={props.name} required />
            </p>
            <p>
                <label htmlFor="category">Category:</label>
                <input type="text" name="category" defaultValue={props.category} required />
            </p>
            <p>
                <label htmlFor="description">Description:</label>
                <textarea name="description" defaultValue={props.description} required></textarea>
            </p>
            <p>
                <label htmlFor="price">Price:</label>
                <input type="number" name="price" step="0.01" defaultValue={props.price} required />
            </p>
            <section>
                <div>
                    <p id="img-prev-section">
                        {prevSrc!=""?
                        (<img id="img-prev" src={prevSrc}></img>):
                        ("")
                        }
                    </p>
                </div>
                <p id="img-upload">
                    <label htmlFor="image">Upload Image:</label>
                    <input type="file" name="image" accept="image/*" onChange={uploadImage} />
                </p>
            </section>
            <p>
                <button type="submit">Submit</button>
            </p>
            <p id="status-message">{result}</p>
        </form>
    );
};

export default EditDialog;