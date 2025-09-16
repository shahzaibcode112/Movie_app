import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import { useNavigation } from "@react-navigation/native";
import { styles } from "../theme/styles";
import Movieslist from "../components/Movieslist";
import Loading from "../components/Loading";
import {
  getpersondetails,
  getpersonmovies,
  image185,
  image382,
} from "../api/movies";
var { width, height } = Dimensions.get("window");
const Personscreen = ({ route }) => {
  const item = route?.params?.movie;
  const navigation = useNavigation();
  const [isfavorite, togglefavorite] = useState(false);
  const [person, setperson] = useState({});
  const [personmovies, setpersonmovies] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetchpersondetails(item.id);
    fetchpersonmovies(item.id);
  }, [item]);
  const fetchpersondetails = async (id) => {
    const data = await getpersondetails(id);
    if (data) setperson(data);
    setLoading(false);
  };
  const fetchpersonmovies = async (id) => {
    const data = await getpersonmovies(id);
    if (data && data.cast) setpersonmovies(data.cast);
    setLoading(false);
  };
  return (
    <ScrollView
      className="flex-1 bg-neutral-800"
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      {/* backbutton */}
      <SafeAreaView
        className={" z-20 w-full flex-row justify-between items-center px-4"}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.background}
          className="rounded-xl p-1 "
        >
          <ChevronLeftIcon size={28} strokeWidth={2.5} color={"white"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => togglefavorite(!isfavorite)}>
          <HeartIcon size={35} color={isfavorite ? "red" : "white"} />
        </TouchableOpacity>
      </SafeAreaView>
      {/* person details */}
      {loading ? (
        <Loading />
      ) : (
        <View>
          <View
            className="flex-row justify-center"
            style={{
              shadowColor: "gray",
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 1,
              shadowRadius: 40,
              elevation: 10,
            }}
          >
            <View className="w-72 h-72 rounded-full border-2 border-neutral-500 items-center overflow-hidden mt-5 ">
              <Image
                source={{ uri: image185(person.profile_path) }}
                style={{ width: width * 0.74, height: height * 0.43 }}
              />
            </View>
          </View>
          <View className="mt-6">
            <Text className="text-white text-3xl text-center font-bold">
              {person.name}
            </Text>
            <Text className="text-neutral-500 text-base text-center ">
              {person.place_of_birth}
            </Text>
          </View>
          <View className="mx-3 p-4 flex-row justify-around items-center mt-6 bg-neutral-700 rounded-full">
            <View className="items-center border-r-2 border-r-neutral-400 px-2">
              <Text className="text-white  font-semibold ">Gender</Text>
              <Text className="text-neutral-300  text-sm ">
                {person.gender == "1" ? "Female" : "Male"}
              </Text>
            </View>
            <View className="items-center border-r-2 border-r-neutral-400 px-2">
              <Text className="text-white  font-semibold ">Birthday</Text>
              <Text className="text-neutral-300  text-sm ">
                {person.birthday}
              </Text>
            </View>
            <View className="items-center border-r-2 border-r-neutral-400 px-2">
              <Text className="text-white  font-semibold ">Known for</Text>
              <Text className="text-neutral-300  text-sm ">
                {person.known_for_department}
              </Text>
            </View>
            <View className="items-center  px-2">
              <Text className="text-white  font-semibold ">Popularity</Text>
              <Text className="text-neutral-300  text-sm ">
                {person.popularity}
              </Text>
            </View>
          </View>
          <View className="mx-4 my-6 space-y-2">
            <Text className="text-white text-lg font-semibold">Biography</Text>
            <Text className="text-neutral-400 tracking-wide">
              {person.biography}{" "}
            </Text>
          </View>
          {/* movies list */}

          <Movieslist
            title={` ${person.name} Movies`}
            hideseeAll={true}
            data={personmovies}
          />
        </View>
      )}
    </ScrollView>
  );
};

export default Personscreen;
