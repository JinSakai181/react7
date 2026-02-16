import Numbers from "../__molecules/Numbers";
import Button from "../__atoms/Button";
import StarIcon from "../../assets/star.png";
import PaymentIcon from "../../assets/payment.png";

function Card() {
  //   const [submit, setSubmit] = useState();???

  return (
    <div className="card">
      <div className="rating">
        <div className="star">
          <img src={StarIcon} alt="" />
        </div>

        <h2>How did we do?</h2>
        <p>Please let us know how we did with your support request!</p>

        <Numbers />

        <Button text="SUBMIT" onClick={() => setSubmit()} />
      </div>

      <div className="thank-you" style={{ display: "none" }}>
        <h2>Thank you!</h2>
        <p>
          We appreciate you taking the time to give a rating. If you ever need
          more support, don’t hesitate to get in touch!
        </p>
        <img src={PaymentIcon} alt="" />
      </div>
    </div>
  );
}

export default Card;
