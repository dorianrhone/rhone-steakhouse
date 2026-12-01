import "./ItemCard.css";
import ItemDialog from "../itemDialog/ItemDialog";
import { useState } from "react";
import { API_BASE_URL } from "../../config";

const ItemCard = (props) => {
    const [showDialog, setShowDialog] = useState(false);

    const showDetails = () => {
        setShowDialog(true);
    };

    const hideDetails = (e) => {
        if(e) {
            e.stopPropagation();
        }
        setShowDialog(false);
    };

    return (
        <div className="item-card" onClick={showDetails}>
            <img src={`${API_BASE_URL}/images/${props.img_name}`} alt="Item" />
            <div className="item-details">
                <div className="item-header">
                    <h3>{props.name}</h3>
                    <span className="item-price">{props.price}</span>
                </div>
                <p>{props.description}</p>
                {showDialog && <ItemDialog
                    _id={props._id}
                    name={props.name}
                    category={props.category}
                    description={props.description}
                    price={props.price}
                    img_name={props.img_name}
                    item={props} 
                    onClose={hideDetails} 
                    updateMenuItem={props.updateMenuItem}
                    hideMenuItem={props.hideMenuItem}
                    />}
            </div>
        </div>
    );
};

export default ItemCard;