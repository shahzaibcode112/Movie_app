import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../theme/styles";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "react-native-heroicons/outline";
import { useNavigation } from "@react-navigation/native";
import Loading from "../components/Loading";
import { image185 } from "../api/movies";
var { width, height } = Dimensions.get("window");
const SeeAllscreen = ({ route  }) => {
  const item = route?.params?.movie;
  const title = route?.params?.title;
  const navigation = useNavigation();
  const [results, setresults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    if (item) setresults(item);
    setLoading(false);
  }, [item]);
  return (
    <SafeAreaView className=" flex-1 bg-neutral-800">
      <View className="flex-row justify-between items-center mx-6 my-4">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.background}
          className="rounded-xl p-1 "
        >
          <ChevronLeftIcon size={28} strokeWidth={2.5} color={"white"} />
        </TouchableOpacity>
      </View>
      {/* results */}
      {loading ? (
        <Loading />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 15 }}
          className="space-y-3"
        >
          <View className="flex justify-between items-center mx-6 mb-4">
            <Text className="text-white font-bold text-3xl ml-1">
             All {title}<Text style={styles.text}>M</Text>ovies
            </Text>
          </View>
          <View className="flex-row flex-wrap justify-evenly">
            {results.map((item, index) => {
              return (
                <TouchableWithoutFeedback
                  key={index}
                  onPress={() => navigation.push("Movie", { movie: item })}
                >
                  <View className="space-y-3 mb-4">
                    <Image
                      className="rounded-3xl"
                      source={{ uri: image185(item.poster_path) }}
                      style={{ width: width * 0.44, height: height * 0.3 }}
                    />
                    <Text className="text-neutral-300 ml-1">
                      {item?.title?.length > 22
                        ? item.title.slice(0, 22) + "..."
                        : item.title}
                    </Text>
                  </View>
                </TouchableWithoutFeedback>
              );
            })}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default SeeAllscreen;
