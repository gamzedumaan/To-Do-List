import React, { FC } from "react";
import { TextInput, View } from "react-native";

interface Input {
  placeHolder: string;
  value: string;
  onChangeText: (text: string) => void;
}
const InputComp: FC<Input> = ({ placeHolder, value, onChangeText }) => {
  return (
    <View>
      <TextInput
        style={{
          width: 330,
          height: 35,
          backgroundColor: "#D9D9D9",
          borderRadius: 10,
          paddingLeft: 10,
        }}
        placeholder={placeHolder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default InputComp;
