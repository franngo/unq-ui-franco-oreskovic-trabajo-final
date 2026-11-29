import axiosInstance from "./axios";

export const validateWord = async (palabra: string) => {
	try {
		const response = await axiosInstance.get("api/validate", {
            params: {
			    word: palabra,
		    },
        });
		return response.data;
	} catch (error) {
		throw error;
	}
}