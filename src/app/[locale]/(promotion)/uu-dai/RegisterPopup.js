import { XMarkIcon } from "@heroicons/react/24/outline";
import { Calendar, Global, Location } from "iconsax-reactjs";
import { useEffect, useRef } from "react";

import { useAppContext } from "@/components/layout/AppContext";
import { Field, Form } from "@/components/shared/Form";
import TabStep from "@/components/shared/Form/TabStep";
import Image from "@/components/shared/Image";
import SpanLang from "@/components/shared/Locales/SpanLang";
import MySlider from "@/components/shared/MySlider";
import { PortalComponent } from "@/components/shared/Portal";
import useClickOutside from "@/hooks/useClickOutside";
import { formatStartEnd } from "@/utils/common";
export default function RegisterPopup({ onClose }) {
    const ref = useRef(null);
    const { settings } = useAppContext();

    useClickOutside(ref, onClose);

    useEffect(() => {
        // Disable scroll when the popup is open
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        return () => {
            // Enable scroll when the popup is closed
            document.body.style.overflow = "auto";
            document.documentElement.style.overflow = "auto";
        };
    }, []);

    return (
        <PortalComponent>
            <div className="bg-black/20 fixed top-0 left-0 w-full h-screen z-50 flex items-start lg:items-center justify-center no-scrollbar overflow-auto">
                <div
                    className="bg-white rounded-lg shadow-lg p-2 w-[90%] max-w-[1268px] flex flex-col lg:flex-row gap-5 relative"
                    ref={ref}
                >
                    <button
                        className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md z-10 hover:bg-gray-100 transition-colors"
                        onClick={onClose}
                        type="button"
                    >
                        <XMarkIcon className="w-6 h-6 text-black" />
                    </button>
                    <div className="flex-1 overflow-hidden relative text-left">
                        <Image
                            alt="Background"
                            className="w-full h-full object-cover rounded-lg"
                            fill
                            src="/assets/bg-form.png"
                        />
                        <div className="flex flex-col justify-between relative p-5 h-full">
                            <Image
                                alt="Logo"
                                className="object-contain mb-10"
                                height={248}
                                src={settings?.site_logo_dark}
                                width={248}
                            />

                            <div className="space-y-5">
                                <h3 className="text-3xl lg:text-4xl !leading-normal font-medium text-[#002D7E]">
                                    <SpanLang>
                                        Hợp Tác Cùng #VibrantHoChiMinhCity –
                                        Mang Ưu Đãi Tốt Nhất Đến Du Khách!
                                    </SpanLang>
                                </h3>
                                <p>
                                    <SpanLang>
                                        Bạn là doanh nghiệp du lịch? Cùng hợp
                                        tác với #VibrantHoChiMinhCity để mang
                                        đến những ưu đãi hấp dẫn và trải nghiệm
                                        tuyệt vời nhất cho du khách ngay hôm
                                        nay!
                                    </SpanLang>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 py-12 space-y-3">
                        <Form className="px-3 2xl:px-5" useSteps={4}>
                            <h3 className="text-3xl font-medium mb-5">
                                <SpanLang>Đăng ký hợp tác</SpanLang>
                            </h3>

                            <TabStep tabIndex={1}>
                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Tên doanh nghiệp"
                                        name="company_name"
                                        placeholder="Nhập tên doanh nghiệp..."
                                    />

                                    <Field
                                        label="Mã số thuế"
                                        name="tax_code"
                                        placeholder="Nhập mã số thuế..."
                                    />
                                </div>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Địa chỉ"
                                        name="address"
                                        placeholder="Nhập địa chỉ..."
                                    />
                                    <Field
                                        label="Số điện thoại"
                                        name="phone"
                                        placeholder="Nhập số điện thoại..."
                                    />
                                </div>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Tên sản phẩm/ dịch vụ - % ưu đãi"
                                        name="email"
                                        placeholder="Nhập tên sản phẩm..."
                                    />
                                    <Field
                                        label="Website"
                                        name="website"
                                        placeholder="Nhập website..."
                                    />
                                </div>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Giá gốc"
                                        name="original_price"
                                        placeholder="Nhập giá gốc..."
                                        type="number"
                                    />
                                    <Field
                                        label="Giá ưu đãi"
                                        name="discounted_price"
                                        placeholder="Nhập giá ưu đãi..."
                                        type="number"
                                    />
                                </div>
                            </TabStep>

                            <TabStep tabIndex={2}>
                                <Field
                                    className="textarea textarea-bordered w-full h-[200px]"
                                    label="Thông tin giới thiệu chung về doanh nghiệp và dịch vụ ưu đãi muốn quảng bá tại website của chúng tôi ( Tối đa 200 từ)"
                                    name="description"
                                    placeholder="Nhập mô tả..."
                                    type="textarea"
                                />
                            </TabStep>

                            <TabStep tabIndex={3}>
                                <h4 className="text-lg font-medium mb-3">
                                    <SpanLang>
                                        Thời gian hiệu lực của ưu đãi
                                    </SpanLang>
                                </h4>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Ngày bắt đầu"
                                        name="start_date"
                                        placeholder="Chọn ngày bắt đầu..."
                                        type="date"
                                    />

                                    <Field
                                        label="Link đặt dịch vụ ưu đãi trực tuyến (nếu có)"
                                        name="booking_link"
                                        placeholder="Nhập link đặt dịch vụ..."
                                    />
                                </div>

                                <Field
                                    label="Mã ưu đãi (nếu có)"
                                    name="promo_code"
                                    placeholder="Nhập mã ưu đãi..."
                                />

                                <Field
                                    className="textarea textarea-bordered w-full h-[150px]"
                                    label="Các điều khoản và điều kiện khác (tối đa 100 từ)"
                                    name="terms_conditions"
                                    placeholder="Nhập điều khoản và điều kiện..."
                                    type="textarea"
                                />
                            </TabStep>

                            <TabStep tabIndex={4}>
                                <h4 className="text-lg font-medium mb-3">
                                    <SpanLang>
                                        Thông tin liên hệ của đại diện doanh
                                        nghiệp
                                    </SpanLang>
                                </h4>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Họ và tên"
                                        name="contact_name"
                                        placeholder="Nhập họ và tên..."
                                    />
                                    <Field
                                        label="Chức vụ"
                                        name="position"
                                        placeholder="Nhập chức vụ..."
                                    />
                                </div>

                                <div className="flex flex-col lg:flex-row gap-5">
                                    <Field
                                        label="Email"
                                        name="contact_email"
                                        placeholder="Nhập email..."
                                        type="email"
                                    />
                                    <Field
                                        label="Số điện thoại"
                                        name="contact_phone"
                                        placeholder="Nhập số điện thoại..."
                                        type="tel"
                                    />
                                </div>

                                <Field
                                    className="checkbox checkbox-primary"
                                    name="agreement"
                                    placeholder="Tôi đồng ý với các điều khoản và điều kiện của chương trình hợp tác"
                                    required
                                    type="checkbox"
                                />
                            </TabStep>
                        </Form>
                    </div>
                </div>
            </div>
        </PortalComponent>
    );
}
