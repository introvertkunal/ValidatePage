import { useNavigate } from "react-router-dom";
import "../styles/ErrorPage.css";

const ErrorPage:React.FC = () => {

    const navigate = useNavigate();

    const backhome = () => {
         navigate('/');
    }

    return (<>
            <div className="error-404">
              404
            </div>
            <div className="error-page">
             PAGE NOT FOUND
            </div>
            <div className="back-box">
            <div className="back-home"
             onClick={backhome}
            >
            BACK TO HOME
            </div>
            </div>
            </>
    )
}

export default ErrorPage;