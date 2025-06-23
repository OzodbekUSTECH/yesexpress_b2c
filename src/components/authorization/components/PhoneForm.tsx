import React from 'react';
import { Controller } from 'react-hook-form';

interface PhoneFormProps {
  control: any;
  error: string | null;
}

const formatPhoneForDisplay = (raw: string) => {
  const digits = raw.replace(/\D/g, "").substring(3); // Remove +998
  let formatted = "+998";
  if (digits.length > 0) formatted += " " + digits.substring(0, 2);
  if (digits.length > 2) formatted += " " + digits.substring(2, 5);
  if (digits.length > 5) formatted += " " + digits.substring(5, 7);
  if (digits.length > 7) formatted += " " + digits.substring(7, 9);
  return formatted;
};

const PhoneForm: React.FC<PhoneFormProps> = ({ control, error }) => {
  return (
      <Controller
          name="phoneNumber"
          control={control}
          render={({ field, fieldState }) => (
              <div className="space-y-1">
                <label htmlFor="phone" className="authorization_text_color flex flex-col space-y-2">
                  <span className="label-span">Телефон</span>
                  <input
                      id="phone"
                      className="auth-input"
                      type="text"
                      placeholder="+998 XX XXX XX XX"
                      maxLength={17}
                      value={formatPhoneForDisplay(field.value || '')}
                      onChange={(e) => {
                        let value = e.target.value.replace(/\D/g, '');
                        if (!value.startsWith('998')) value = '998';
                        value = value.substring(0, 12);
                        field.onChange('+' + value);
                      }}
                  />
                  {(fieldState.error || error) && (
                      <p className="text-red-500 text-sm">{fieldState.error?.message || error}</p>
                  )}
                </label>
              </div>
          )}
      />
  );
};

export default PhoneForm;
