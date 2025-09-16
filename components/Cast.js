import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { image185 } from "../api/movies";

const Cast = ({ cast,navigation }) => {
  // let personname = "Rayn Ranold";
  // let charname = "Deadpool";
  return (
    <View className="my-6">
      <Text className="text-white text-lg mx-4 mb-5">Top cast</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      >
        {cast &&
          cast.map((item, index) => {
            return (
              <TouchableOpacity onPress={()=>navigation.navigate('Person',{movie : item})} key={index} className="mr-4 items-center">
                <View className="w-20 h-20 rounded-full border border-neutral-500 items-center overflow-hidden">
                <Image className ='rounded-2xl w-20 h-20' source={{uri : image185(item.profile_path)}}/>
                </View>
                <Text className="text-white text-xs mt-1">
                  {item.name?.length > 12
                    ? item.name.slice(0, 12) + "..."
                    : item.name }
                </Text>
                <Text className="text-neutral-400 text-xs mt-1">
                  {item.character?.length > 10
                    ? item.character.slice(0, 10) + "..."
                    : item.character}
                </Text>
              </TouchableOpacity>
            );
          })}
      </ScrollView>
    </View>
  );
};

export default Cast;
