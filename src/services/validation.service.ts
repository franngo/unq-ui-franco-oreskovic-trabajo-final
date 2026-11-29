import axiosInstance from "./axios";

export interface ValidateWordResponse {
    exists: boolean;
}

export const validateWord = async (palabra: string): Promise<ValidateWordResponse> => {
	try {
		const response = await axiosInstance.get<ValidateWordResponse>("/api/validate", {
            params: {
			    word: palabra,
		    },
        });
		return response.data;
	} catch (error) {
		throw error;
	}
}