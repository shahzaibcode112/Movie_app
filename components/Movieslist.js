import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { styles } from "../theme/styles";
import { useNavigation } from "@react-navigation/native";
import { image185 } from "../api/movies";
var { width, height } = Dimensions.get("window");
const Movieslist = ({ title, data, hideseeAll, }) => {
  const navigation = useNavigation();
  return (
    <View className="mb-8 space-y-4">
      <View className="flex-row justify-between items-center mx-4">
        <Text className="text-xl text-white font-semibold">{title}</Text>
        {!hideseeAll && (
          <TouchableOpacity  onPress={() => navigation.navigate("SeeAll",{ movie : data,title: title})}>
            <Text style={styles.text} className="text-lg">
              See All
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {/* movies row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
      >
        {data.map((item, index) => {
          const moviename = item.title;
          return (
            <TouchableWithoutFeedback
              key={index}
              onPress={() => navigation.push("Movie", {movie : item})}
            >
              <View className=" mr-4 mt-3">
                <Image
                  //  source={require("../assets/Images/postter-2.png")}
                  source={{ uri: image185(item.poster_path) }}
                  style={{ width: width * 0.33, height: height * 0.22 }}
                  className="rounded-3xl"
                />
                <Text className="text-neutral-300 ml-1">
                  {moviename?.length > 14
                    ? moviename.slice(0, 14) + "..."
                    : moviename}
                </Text>
              </View>
            </TouchableWithoutFeedback>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default Movieslist;
