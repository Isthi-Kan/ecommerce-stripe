import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";



export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency = 'Rs';
    const delivery_fee = 300;
    const backend_url = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/+$/, "");
    const CART_STORAGE_KEY = 'cartItems';
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (error) {
            return {};
        }
    });
    const [cartEventCount, setCartEventCount] = useState(0);
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState(() => {
        try {
            return localStorage.getItem('token') || '';
        } catch {
            return '';
        }
    });
    const navigate = useNavigate();

    const addToCart = async (itemId, size) => {

        if (!size) {
            toast.error("Select Product Size");
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        setCartItems(cartData);
        setCartEventCount(prev => prev + 1);

        if(token){
            try {
                await axios.post(backend_url + '/api/cart/add', { itemId, size }, {headers: { token }});
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }

        }
    }

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];
                    }

                } catch (error) {

                }

            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId,size,quantity) => {
         let cartData = structuredClone(cartItems);
         cartData[itemId][size] = quantity;
         setCartItems(cartData);

         if(token){
            try {
                await axios.post(backend_url + '/api/cart/update', { itemId, size, quantity }, {headers: { token }});
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }

         }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }

    const getProductsData = async () => {
        try {
            if (!backend_url) {
                toast.error("Missing VITE_BACKEND_URL in frontend .env");
                return;
            }

            const response = await axios.get(`${backend_url}/api/product/list`);
            
            if (response.data.success) {
                
                setProducts(response.data.products);
            }else {
                toast.error(response.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        } 
    };

    const getUserCart = async (token) => {
        try {
            if (!token) return;

            const response = await axios.post(backend_url + '/api/cart/get', {}, {headers: { token }});
            
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }

        } catch (error) {
            if (error?.response?.status === 401) {
                localStorage.removeItem('token');
                setToken('');
                setCartItems({});
                return;
            }

            console.log(error);
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getProductsData();
    }, []);

    // token is initialized from localStorage in state initializer

    useEffect(() => {
        if (token) {
            getUserCart(token);
        }
    }, [token]);

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (error) {
            // ignore storage errors
        }
    }, [cartItems]);


    const value = {
        products,
        currency,
        delivery_fee,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItems,
        addToCart,setCartItems,
        getCartCount,
        cartEventCount,
        updateQuantity,
        getCartAmount,navigate, backend_url,setToken,token,setCartItems
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
}

export default ShopContextProvider;