import Bagitem from '../components/Bagitem';
import Bagsummary from '../components/Bagsummary'



const Bags = () => {

    return(
        <>
         <main>
      <div class="bag-page">
        <div class="bag-items-container">
            <Bagitem />
        </div>
       
            <Bagsummary />

      </div>
    </main>
        
        </>
    )
}
export default Bags;