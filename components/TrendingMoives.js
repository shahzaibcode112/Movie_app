import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, Dimensions, Image, TouchableWithoutFeedback } from "react-native";
import Carousel from "react-native-snap-carousel";
import { image500 } from "../api/movies";
var { width, height } = Dimensions.get("window");
const TrendingMoives = ({ data }) => {
  const navigation = useNavigation();
  const handleClick=(item)=>{
    navigation.navigate("Movie",{movie :item})
  }
  return (
    <View className="mb-8">
      <Text className="text-xl text-white mx-4 mb-5">Trending</Text>

      <Carousel
        data={data}
        renderItem={({ item }) => <MovieCard handleClick={handleClick} item={item} />}
        firstItem={1}
        inactiveSlideOpacity={0.60}
        sliderWidth={width}
        itemWidth={width * 0.62}
        slideStyle={{ display: "flex", alignItems: "center" }}
      />
    </View>
  );
};

export default TrendingMoives;

const MovieCard = ({ item ,handleClick}) => {

  return (
    <TouchableWithoutFeedback onPress={()=>handleClick(item)}>
      <Image
        // source={require("../assets/Images/pngwing.com.png")}
        source={{uri : image500(item.poster_path)}}
        style={{ width: width * 0.6, height: height * 0.4 }}
        className="rounded-3xl"
        />
        </TouchableWithoutFeedback>
   
  );
};
 