import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile, logout } from '../redux/slices/authSlice';
import { fetchSavedCandidates, saveCandidateToggle } from '../redux/slices/candidateSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);

  const login = async () => {
    return dispatch(fetchUserProfile());
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  return { ...auth, login, logoutUser };
};

export const useSavedCandidates = () => {
  const dispatch = useDispatch();
  const candidates = useSelector(state => state.candidates);

  const loadSavedCandidates = () => {
    return dispatch(fetchSavedCandidates());
  };

  const toggleSaveCandidate = (candidateId) => {
    return dispatch(saveCandidateToggle(candidateId));
  };

  return { ...candidates, loadSavedCandidates, toggleSaveCandidate };
};
