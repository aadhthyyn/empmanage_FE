
import axios from "axios";

const AxiosConfig = async (
  method,
  url,
  data = {},
  headers = {}
) => {
  return await axios({
    method,
    url,
    data,
    headers,
  });
};

export default AxiosConfig;
