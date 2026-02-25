import { useMemo, useRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

interface PinInputProps {
  value: string;
  onChange: (next: string) => void;
  length?: number;
  autoFocus?: boolean;
  className?: string;
}

export function PinInput({
  value,
  onChange,
  length = 6,
  autoFocus = false,
  className = "",
}: PinInputProps) {
  const inputRef = useRef<TextInput>(null);

  const digits = useMemo(() => {
    const normalized = value.slice(0, length);
    return Array.from({ length }, (_, index) => normalized[index] ?? "");
  }, [value, length]);

  const handleChange = (text: string) => {
    const numeric = text.replace(/[^0-9]/g, "").slice(0, length);
    onChange(numeric);
  };

  return (
    <View className={className}>
      <Pressable
        onPress={() => inputRef.current?.focus()}
        className="flex-row justify-center"
        style={{ columnGap: 14 }}
      >
        {digits.map((digit, index) => (
          <View
            key={`pin-${index}`}
            className="items-center justify-center"
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              borderWidth: 2,
              borderColor: "#6FA8FF",
              backgroundColor: "#ffffff",
            }}
          >
            <Text className="text-base font-bold text-fin-fence-blue">
              {digit}
            </Text>
          </View>
        ))}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="numeric"
        maxLength={length}
        autoFocus={autoFocus}
        caretHidden
        className="absolute opacity-0"
      />
    </View>
  );
}
