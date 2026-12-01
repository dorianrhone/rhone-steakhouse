import {API_BASE_URL} from "../../../config";

const DetailsDialog = ({item, showEdit, showDelete}) => {
    return (
        <div id="details-dialog-content">
            <img src={`${API_BASE_URL}/images/${item.img_name}`} alt="Item" />
            <p>{item.category}</p>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <span className="item-price">{item.price}</span>

            {item.category === "SUGGESTIONS" && (
            <div className="item-dialog-buttons">
                <button id="btn-edit-item" onClick={showEdit}>Edit</button>
                <button id="btn-delete-item" onClick={showDelete}>Delete</button>
            </div>
            )}
        </div>
    );
};

export default DetailsDialog;