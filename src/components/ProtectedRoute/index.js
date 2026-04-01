import Cookies from "js-cookie";
import config from "../../config";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const tokenUser = Cookies.get("tokenUser");
  useEffect(() => {
    if (!tokenUser) {
      navigate(config.routes.home);
    }
  }, [tokenUser, navigate]);

  return children;
}

export default ProtectedRoute;
