import { LogOut } from "lucide-react";
import * as S from "./ProfileActions.styles";

const ProfileActions = ({ onLogout }) => {
  return (
    <S.LogoutBtn onClick={onLogout}>
      Logout <LogOut size={16} strokeWidth={2} />
    </S.LogoutBtn>
  );
};

export default ProfileActions;
