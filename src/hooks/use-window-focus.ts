'use client';

export default function useWindowFocus() {
    // const { fetchCart } = useCartStore();
    // const { fetchAddresses } = useAddressStore();
    // const { user } = useAuthStore();

    const onFocus = () => {
        // fetchCart();
        // fetchAddresses({ customerID: user?.customerID || -1 });
    };

    // useEffect(() => {
    //     if (user) {
    //         window.addEventListener('focus', onFocus);
    //     }
    //     return () => {
    //         window.removeEventListener('focus', onFocus);
    //     };
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, [user]);

    return null;
}
