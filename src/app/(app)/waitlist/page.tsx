import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const waitlist = () => {
    return (
        <div className="h-screen w-screen">
            <div className="flex flex-col justify-center items-center">
                <div>
                    Header
                </div>
                <form className="w-3/4">
                    <Input placeholder="First Name"/>
                    <Input placeholder="Last Name"/>
                    <Input placeholder="Phone Number"/>
                    <Input placeholder="Email"/>
                    <Textarea placeholder="Request Features and Comment on Current Features"/>
                </form>
            </div>
        </div>
    )
}

export default waitlist;