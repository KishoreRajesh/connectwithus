import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <form className="bg-white mx-auto w-full max-w-xl border shadow-md rounded-md py-10 px-8">
        <div className="space-y-6">
          <div>
            <Link href="/" aria-label="Go home" />
            <h1 className="text-xl font-semibold text-center mb-1 mt-2">
              Hey People 👋
            </h1>
            <p className="text-sm text-center">Connect with us</p>
          </div>

          <hr className="my-4 border-dashed" />

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="firstname" className="block text-sm">
                  Firstname
                </Label>
                <Input type="text" required name="firstname" id="firstname" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastname" className="block text-sm">
                  Lastname
                </Label>
                <Input type="text" required name="lastname" id="lastname" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="block text-sm">
                MailID
              </Label>
              <Input type="email" required name="email" id="email" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pwd" className="block text-sm">
                Password
              </Label>
              <Input type="password" required name="pwd" id="pwd" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="block text-sm">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Type your message here..."
                className="min-h-[100px]"
                required
              />
            </div>

            <Button className="w-full">Continue</Button>
          </div>
        </div>
      </form>
    </div>
  );
}