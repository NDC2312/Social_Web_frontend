import Header from '../components/Header';
import Slider from '../components/Slider';
import Suggest from '../components/Suggest';

import { useSelector } from 'react-redux';

function DefaultLayout({ children }) {
    const { theme } = useSelector((state) => state.theme);
    const user = useSelector((state) => state.user);
    console.log(user);
    console.log('theme', theme);
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <div className="pt-[38px] md:pt-[59px] overflow-x-hidden">
                <div className="h-[calc(100vh-59px)] w-screen grid grid-cols-11 md:gap-x-12 px-3 sm:px-7 md:px-10 py-2 md:py-[10px] relative">
                    <div className="col-span-11 md:col-span-3 h-full overflow-y-hidden hover:overflow-y-auto transition-all duration-300 relative order-1">
                        <Slider />
                    </div>
                    <div className="col-span-11 md:col-span-5 h-full shrink-0 order-3 md:order-2 bg-white">
                        {children}
                    </div>
                    <div className="col-span-11 md:col-span-3 relative order-2 md:order-3 ">
                        <Suggest />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DefaultLayout;
