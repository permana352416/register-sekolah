// Helper untuk set user context di test
import * as AuthContext from '../context/AuthProvider';

/**
 * Set user login context untuk kebutuhan test.
 * @param {object|null} user - data user (null untuk guest)
 */
export function loginAs(user) {
  AuthContext.useAuth.mockReturnValue({ user });
}
