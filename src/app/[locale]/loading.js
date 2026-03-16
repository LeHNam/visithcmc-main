import Loading from "@/components/shared/Loading";

export default function LoadingPage() {
    return (
        <>
            <div className="h-screen" />

            <div className="fixed top-0 left-0 w-full h-full bg-white/50 z-50 flex items-center justify-center">
                <Loading />
            </div>
        </>
    );
}
