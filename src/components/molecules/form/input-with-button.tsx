'use client'

import { Control, useFormContext } from 'react-hook-form'
import { Button } from '@/components/atoms/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/atoms/form'
import { Input } from '@/components/atoms/input'

interface InputWithButtonProps {
  label?: string
  name: string
  submitText: string
  placeholder?: string
}

const InputWithButton = ({
  label,
  name,
  submitText,
  placeholder = 'Email',
}: InputWithButtonProps) => {
  const { control } = useFormContext()

  return (
    <div className="w-full max-w-sm space-y-2">
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {label && <FormLabel>{label}</FormLabel>}
            <div className="flex w-full items-center space-x-2">
              <FormControl>
                <Input
                  placeholder={placeholder}
                  {...field}
                  className="rounded-full"
                />
              </FormControl>
              <Button type="submit" className="rounded-full">
                {submitText}
              </Button>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}

export default InputWithButton
