import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
    return (
        <html>
            <body>
                <div className="h-screen flex flex-col items-center justify-center text-center gap-5">
                    <Image
                        alt="404 Not Found"
                        height={500}
                        src="/assets/imgs/404.svg"
                        width={500}
                    />

                    <h2 className="text-4xl font-bold text-center">
                        Không tìm thấy trang!
                    </h2>

                    <p className="text-center">
                        Xin lỗi, địa chỉ bạn truy cập không tồn tại Có thể URL
                        bị hỏng hoặc đã bị quản trị viên xóa bỏ
                    </p>

                    <Link className="btn btn-primary text-white" href="/">
                        Quay về trang chủ
                    </Link>
                </div>
            </body>
        </html>
    );
}
