import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../api/auth';

const ADMIN_EMAIL = 'mrao.mathi@gmail.com';

function useAdminGuard() {
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => {
        if (res.data?.login?.toLowerCase() !== ADMIN_EMAIL) {
          navigate('/profile', { replace: true });
        }
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login', { replace: true });
        else navigate('/profile', { replace: true });
      });
  }, [navigate]);
}

export default useAdminGuard;
