import './Boxes.css'
const Boxes = () =>{
    return(
        <div className="whole-box">
            <div className="small-box1">
                <h3>FOOD DELIVERY</h3>
                <p>FROM RESTAURANTS</p>
                <h4 class="offer">UPTO 60% OFF</h4>
                <div class="arrow">➜</div>
                <img src="high-angle-oatmeal-bowl-with-raspberries-copy-space-removebg-preview.png" alt="Food"></img>
            </div>
            <div className="small-box2">
                <h3>INSTAMART</h3>
                <p>INSTANT GROCERY</p>
                <h4 class="offer">UPTO 60% OFF</h4>
                <div class="arrow">➜</div>
                <img src="vegetables-herbs-basket-removebg-preview.png" alt="Grocery"></img>
            </div>
            <div className="small-box3">
                <h3>DINEOUT</h3>
                <p>EAT OUT & SAVE MORE</p>
                <h4 class="offer">UPTO 50% OFF</h4>
                <div class="arrow">➜</div>
                <img src="bottom-view-fork-spoon-knife-plate-green-surface-removebg-preview.png" alt="Dineout"></img>
            </div>
        </div>

    )
}

export default Boxes;