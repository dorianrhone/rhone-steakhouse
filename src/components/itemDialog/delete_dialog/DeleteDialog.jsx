import React, { useState } from 'react';
import { API_BASE_URL } from '../../../config';
import "./DeleteDialog.css";

const DeleteDialog = (props) => {
    const [result, setResult] = useState("");

    const deleteMenuItem = async () => {
        setResult("Deleting menu item...");

        const response = await fetch(`${API_BASE_URL}/api/menu/${props.menuItem._id}`, {
            method: 'DELETE',
        });

        if(response.status === 200) {
            setResult("Menu item deleted successfully.");
            props.closeDialog();
            props.hideMenuItem();
        }
    };

    return (
        <>
            <h3>Are you sure you want to delete {props.name}?</h3>
            <section id="delete-buttons">
                <button onClick={props.closeDialog}>No</button>
                <button onClick={deleteMenuItem}>Yes</button>
            </section>
            <p id="status-message">{result}</p>
        </>
    );
};

export default DeleteDialog;