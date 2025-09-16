import { useNavigation, useRoute } from "@react-navigation/native";
import  {  useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  Image,
  Dimensions,
} from "react-native";
import { ChevronLeftIcon } from "react-native-heroicons/outline";
import { HeartIcon } from "react-native-heroicons/solid";
import { styles, theme } from "../theme/styles";
import { LinearGradient } from "expo-linear-gradient";
import Cast from "../components/Cast";
import Movieslist from "../components/Movieslist";
import Loading from "../components/Loading";
import { getmoviecredits, getmoviedetail, getmoviesimilar, image500 } from "../api/movies";

const ios = Platform.OS === "ios";
const topmargin = ios ? "" : "m-3";
var { width, height } = Dimensions.get("window");
const Moviescreen = ({route}) => {
  const item = route?.params?.movie;
  const [isfavorite, togglefavorite] = useState(false);
  const [cast, setcast] = useState([1, 2, 3, 4, 5]);
  const [similar, setsimilar] = useState([1, 2, 3, 4, 5]);
  const [movie, setmovie] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  useEffect(() => {
    setLoading(true)
    fetehmovieDetails(item.id);
    fetchemovieCredits(item.id);
    fetchesimilarmovie(item.id);
  }, [item]);

  const fetehmovieDetails = async (id) => {
    const data = await getmoviedetail(id); 
    if (data) setmovie(data);
    setLoading(false)
  }
  const fetchemovieCredits = async (id) => {
    const data = await getmoviecredits(id);
    if (data && data.cast) setcast(data.cast);
    setLoading(false)
  }
  const fetchesimilarmovie = async (id) => {
    const data = await getmoviesimilar(id);
    if (data && data.results) setsimilar(data.results);
    setLoading(false)
  }

  return (
    <View className="flex-1 bg-neutral-900">
      {/* back button and movie poster */}
      <View className="w-full">
        <SafeAreaView
          className={
            "absolute z-20 w-full flex-row justify-between items-center px-4"
          }
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.background}
            className="rounded-xl p-1 "
          >
            <ChevronLeftIcon size={28} strokeWidth={2.5} color={"white"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>togglefavorite(!isfavorite)}>
            <HeartIcon
              size={35}
              color={isfavorite ? theme.background : "white"}
            />
          </TouchableOpacity>
        </SafeAreaView>
      </View>
      {loading ? (
        <Loading />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: 20 }}
          className="flex-1 bg-neutral-900"
        >
          <View>
            <Image
              source={{uri : image500(movie.poster_path)}}
              style={{ width: width, height: height * 0.55 }}
            />
            <LinearGradient
              colors={["transparent", "rgba(23,23,23,0.8)", "rgba(23,23,23,1)"]}
              style={{ width: width, height: height * 0.4 }}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              className="absolute bottom-0"
            />
          </View>
          {/* movie details */}
          <View style={{ marginTop: -(height * 0.09) }} className="space-y-3 ">
            {/* title */}
            <Text className="text-white text-3xl font-bold text-center tracking-wider">
              {movie.title}
            </Text>
            {/* status , release runtime */}
            <Text className="text-neutral-400 text-base text-center">
              {movie?.status} • {movie?.release_date?.split('-')[0]} • {movie?.runtime} mins
            </Text>
            {/* gneres */}
            <View className="flex-row space-x-2 justify-center mx-4">
              {
                movie?.genres?.map((genre, index) => {
                  let showdot = index+1 != movie.genres.length
                  return(
                      <Text key={index} className="text-neutral-400 font-semibold text-base text-center">
                {genre?.name}{showdot ? " • " : ""}
              </Text>
                  )
                })
              }

              {/* <Text className="text-neutral-400 font-semibold text-base text-center">
                Action •
              </Text>
              <Text className="text-neutral-400 font-semibold text-base text-center">
                Thriller •
              </Text>
              <Text className="text-neutral-400 font-semibold text-base text-center">
                Comedy •
              </Text> */}
            </View>
            {/* description */}
            <Text className="text-neutral-400 text-base mx-4 tracking-wide text-justify ">
              {movie?.overview}
            </Text>
          </View>

          {/* cast and crew */}
          <Cast navigation={navigation} cast={cast} />
          {/* Similar Movies */}
          <Movieslist
            title={"Similar Movies"}
            data={similar}
            hideseeAll={true}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default Moviescreen;
