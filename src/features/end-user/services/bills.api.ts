import API from "../../../services/http";

export const getBills = () => API.get("/bills");
