/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { PropsWithChildren } from "react";
// import useWindowFocus from '@/hooks/use-window-focus';

interface AuthProviderProps extends PropsWithChildren {
  sessionToken: string | undefined;
  // user: User.Detail | null;
}

export function AuthProvider({ children, sessionToken }: AuthProviderProps) {
  // const { setUser, setClientAuthToken } = useAuthStore();
  // const { fetchCart } = useCartStore();
  // const { fetchAddresses, setIsFetchingAddress } = useAddressStore();
  // // useWindowFocus();
  // // useGeolocationPermission();

  // useState(() => {
  //     setClientAuthToken(sessionToken || '');
  // });

  // useEffect(() => {
  //     setUser(user);
  // }, [user]);

  // useEffect(() => {
  //     if (user) {
  //         fetchCart();
  //         fetchAddresses({
  //             customerID: user.customerID,
  //         });
  //     }
  // }, [user]);

  // // for nonlogin
  // useEffect(() => {
  //     if (!sessionToken) {
  //         fetchCart();
  //         setIsFetchingAddress(false);
  //     }
  // }, []);

  return <>{children}</>;
}
