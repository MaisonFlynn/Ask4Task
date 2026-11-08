'use client';

import { cn } from 'cn';
import { createClient } from '@/lib/supabase/client';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';
import { MapPin, MailIcon, CircleCheck } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from '@/components/ui/combobox';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { CITIES } from '@/lib/constants';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaThreads,
} from 'react-icons/fa6';
import { Badge } from '@/components/ui/badge';

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const [role, setRole] = useState('Asker');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSignUp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);

    try {
      const { error } = await supabase.from('Waitlist').insert({
        Role: role,
        City: city,
        Email: email,
      });
      if (error) throw error;
      setSuccess(true);
      setRole('Asker');
      setCity('');
      setEmail('');
      setError(false);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn('flex flex-col gap-5 max-w-[37em]', className)}
      {...props}
    >
      <form onSubmit={handleSignUp} onInvalid={() => setError(true)}>
        <FieldGroup>
          <div className="flex flex-col items-center text-center gap-2.5 mb-2.5">
            <Badge variant="default">Coming Soon</Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-balance text-primary leading-none lg:font-semibold xl:text-5xl xl:tracking-tighter max-w-4xl text-center [text-box:trim-both_cap_alphabetic] mt-[0.0103em] mb-[0.1673em] sm:mb-[0.1618em] md:mt-[0.0063em] md:mb-[0.163em] xl:mt-[0.0077em] xl:mb-[0.161em] max-[474px]:mb-[0.0217em]">
              Making every task easier
            </h1>
            <FieldDescription className="max-w-4xl text-foreground sm:text-lg leading-[1.1] text-center [text-box:trim-both_cap_alphabetic] mb-[0.179em] sm:mb-[0.1525em] md:mb-[0.169em] xl:mb-[0.175em]">
              Ask4Task connects people needing household work with verified
              service providers, offering a convenient marketplace for home
              services from repairs to renovations.
            </FieldDescription>
          </div>
          <div className="flex flex-col gap-2.5 mx-auto w-full max-w-[28em]">
            <Field>
              <RadioGroup
                defaultValue="Asker"
                className="flex flex-row"
                required
                value={role}
                onValueChange={(value) => setRole(value)}
              >
                <FieldLabel htmlFor="Asker" className="cursor-pointer">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>I’m an Asker</FieldTitle>
                      <FieldDescription className="text-xs sm:text-sm leading-[1.1]">
                        Post jobs and hire Taskers
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="Asker" id="Asker" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="Tasker" className="cursor-pointer">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>I’m a Tasker</FieldTitle>
                      <FieldDescription className="text-xs sm:text-sm leading-[1.1]">
                        Find jobs and get paid
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="Tasker" id="Tasker" />
                  </Field>
                </FieldLabel>
              </RadioGroup>
            </Field>
            <Field>
              <Combobox
                items={CITIES}
                value={city}
                onValueChange={(value) => setCity(value ?? '')}
              >
                <ComboboxInput
                  placeholder="Select a city"
                  aria-invalid={error && !city}
                  className="h-[3rem]"
                  required
                >
                  <InputGroupAddon>
                    <MapPin />
                  </InputGroupAddon>
                </ComboboxInput>
                <ComboboxContent>
                  <ComboboxEmpty>No cities found.</ComboboxEmpty>
                  <ComboboxList>
                    {(group, index) => (
                      <ComboboxGroup key={group.value} items={group.items}>
                        <ComboboxLabel>{group.value}</ComboboxLabel>
                        <ComboboxCollection>
                          {(item) => (
                            <ComboboxItem
                              key={item}
                              value={item}
                              className="cursor-pointer"
                            >
                              {item}
                            </ComboboxItem>
                          )}
                        </ComboboxCollection>
                        {index < CITIES.length - 1 && <ComboboxSeparator />}
                      </ComboboxGroup>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
            <Field>
              <InputGroup className="h-[3rem]">
                <InputGroupInput
                  id="email"
                  type="email"
                  placeholder="Email"
                  aria-invalid={error && !email}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <InputGroupAddon>
                  <MailIcon />
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <Button type="submit" className="h-[3rem] cursor-pointer">
                {isLoading ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Joining the waitlist...
                  </>
                ) : (
                  'Join the waitlist'
                )}
              </Button>
            </Field>
          </div>
        </FieldGroup>
      </form>
      <Dialog open={success} onOpenChange={setSuccess}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 leading-[1.1]">
              <CircleCheck aria-label="Check" className="text-green-600" />
              Thanks for subscribing!
            </DialogTitle>
            <DialogDescription className="leading-[1.1]">
              You&apos;ll hear from us when we publish our next newsletter
              issue.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-row sm:justify-start gap-2 p-1">
            <a
              href="https://www.facebook.com/ask4task.ca"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'size-[3rem] cursor-pointer',
              )}
            >
              <FaFacebook className="size-[1.5rem]" />
            </a>
            <a
              href="https://www.instagram.com/ask4task"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'size-[3rem] cursor-pointer',
              )}
            >
              <FaInstagram className="size-[1.5rem]" />
            </a>
            <a
              href="https://www.linkedin.com/company/ask4task"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'size-[3rem] cursor-pointer',
              )}
            >
              <FaLinkedin className="size-[1.5rem]" />
            </a>
            <a
              href="https://www.threads.com/@ask4task"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Threads"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'size-[3rem] cursor-pointer',
              )}
            >
              <FaThreads className="size-[1.5rem]" />
            </a>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <FieldDescription className="mx-auto w-full max-w-[28em] text-center text-xs text-muted-foreground sm:text-sm px-6 leading-[1.1] [text-box:trim-both_cap_alphabetic] mt-[-0.059em] sm:mt-[-0.047em] md:mt-[-0.032em]">
        By clicking continue, you agree to our{' '}
        <a href="/legal/terms-of-service">Terms of Service</a> and{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
