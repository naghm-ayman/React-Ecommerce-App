import Container from "../Ui/Container";
import MotionEffect from "../Ui/MotionEffect";

export default function AuthLayout({ children, title, subtitle }) {
    return (
        <MotionEffect>
            <Container>
                <div className="flex flex-col md:flex-row bg-white/10 backdrop-blur-lg border border-gray-100 shadow-lg rounded-xl my-6 overflow-hidden max-w-5xl mx-auto">
                    {/* Right Side: Form */}
                    <div className="md:w-[45%] p-5 md:p-7  lg:p-10 flex flex-col bg-white">

                        <div>
                            <h3 className="h3 mb-1">
                                {title}
                            </h3>
                            <div className="text-gray-500 text-xs md:text-sm mb-8">
                                {subtitle}
                            </div>
                            {children}
                        </div>

                    </div>
                    {/* Left Side: Image */}
                    <div className="md:w-[55%]">
                        <img
                            src="../images/fashionable-man-woman-sitting-stair.jpg"
                            alt="Fashion"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
            </Container>
        </MotionEffect>
    )
}
