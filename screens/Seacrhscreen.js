import { useNavigation } from "@react-navigation/native";
import { onPress } from "deprecated-react-native-prop-types/DeprecatedTextPropTypes";
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
  Image,
  Dimensions,
} from "react-native";
import {  LanguageIcon, XMarkIcon } from "react-native-heroicons/outline";
import { SafeAreaView } from "react-native-safe-area-context";
import Loading from "../components/Loading";
import { getsearchmovies, image185, image382 } from "../api/movies";
import debounce from "lodash.debounce";
var { width, height } = Dimensions.get("window");
const Seacrhscreen = () => {
  const navigatiion = useNavigation();
  const [results, setresults] = useState([]);
  const [loading, setLoading] = useState(false);
  const moviename = "spider man across the spider verse";


  const handlesearch = (value) => {
    if(value.length > 2){
      setLoading(true);
     getsearchmovies({
      query : value,
      page : "1",
      include_adult : "false",
      language : "en-US"
     }).then((data)=>{
      if(data && data.results){
        setresults(data.results)
        setLoading(false)
      }
     })
    }else{
      setresults([]);
      setLoading(false);
    }
    
  }
  const handletextdebounce = useCallback(debounce(handlesearch,500), []);
  return (
    <SafeAreaView className={"flex-1 bg-neutral-800"}>
      <View className="flex-row  mx-4 mb-3 justify-center items-center border border-neutral-500 rounded-full px-3 py-1">
        <TextInput
          placeholder="Search Movies"
          placeholderTextColor={"lightgray"}
          className="flex-1 pb-1 pl-6 text-base font-semibold text-white tracking-wider"
          onChangeText={handletextdebounce}
        />
        <TouchableOpacity
          onPress={() => navigatiion.navigate("Home")}
          className="rounded-full bg-neutral-500 p-2 m-1"
        >
          <XMarkIcon size={20} color="white" />
        </TouchableOpacity>

      
      </View>
      {/* results */}
      {results.length > 0 ? (
        loading ? (
          <Loading />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 15 }}
            className="space-y-3"
          >
            <Text className="text-white font-semibold ml-1">
              {" "}
              Results ({results.length})
            </Text>
            <View className="flex-row flex-wrap justify-evenly">
              {results.map((item, index) => {
                return (
                  <TouchableWithoutFeedback
                    key={index}
                    onPress={() => navigatiion.push("Movie", {movie:item})}
                  >
                    <View className="space-y-3 mb-4">
                      <Image
                        className="rounded-3xl"
                        source={{uri : image185(item.poster_path)}}
                        style={{ width: width * 0.44, height: height * 0.3 }}
                      />
                      <Text className="text-neutral-300 ml-1">
                        {item?.original_title?.length > 22
                          ? item.original_title.slice(0, 22) + "..."
                          : item.original_title}
                      </Text>
                    </View>
                  </TouchableWithoutFeedback>
                );
              })}
            </View>
          </ScrollView>
        )
      ) : (
        <View className="flex-1 justify-center items-center">
          <Text className="text-white text-lg">No results found</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Seacrhscreen;
