import { updateAudio } from "@/controls/audio";
import { updateGlobalParams } from "@/shaders/params";

export const refresh = () => {
	updateAudio();
	updateGlobalParams();
};
