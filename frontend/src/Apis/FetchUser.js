import { apiInstance } from "../Instances/Api.instance"

export const fetchUser = async () => {
    let res = await apiInstance.get("/profile");
    console.log(res);
    
    return res.data.user;
}