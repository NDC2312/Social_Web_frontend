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
        <div className="min-h-screen bg-bg-light dark:bg-surface-darker">
            <Header />

            <div className="pt-[38px] md:pt-[59px]">
                <div className="flex h-[calc(100vh-59px)] w-full overflow-hidden">
                    {/* CỘT TRÁI - SLIDER */}
                    <div className="hidden h-full shrink-0 bg-white md:block md:w-[240px] lg:w-[300px] xl:w-[320px] dark:bg-surface-cardDark">
                        <Slider />
                    </div>

                    {/* CỘT GIỮA + PHẢI */}
                    <main className="min-w-0 flex-1 overflow-y-auto">
                        <div
                            className="
                                grid min-h-full w-full grid-cols-1 gap-6
                                py-3 pb-20
                                md:py-4
                                lg:grid-cols-[minmax(0,1fr)_300px]
                                xl:grid-cols-[minmax(0,1fr)_320px]
                            "
                        >
                            <div className="min-w-0 px-3 md:px-5">{children}</div>

                            {/* CỘT PHẢI - GỢI Ý */}
                            <aside className="hidden h-full bg-white lg:block dark:bg-surface-cardDark">
                                <Suggest />
                            </aside>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default DefaultLayout;
