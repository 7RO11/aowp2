<script setup>
// this is an unused copy of the goggles guide with comments for reference
import GuideFooter from '@/components/GuideFooter.vue'
import IngredientsList from '@/components/IngredientsList.vue'
import LinkDropdown from '@/components/LinkDropdown.vue'
import LinkSelector from '@/components/LinkSelector.vue'
import NavBar from '@/components/NavBar.vue'
import TradeskillComponent from '@/components/TradeskillComponent.vue'
import { store } from '@/store'
// in the event that specific database files are missing certain items
// users can still select a database with missing items
if (store.preferredDb === 'tinker') {
  store.setDb('gg')
}
</script>

<template>
  <NavBar />
  <LinkDropdown />
  <p>
    Certain items involved in this process are unavailable on TinkerTools PRK. The preferred
    database has been set to PRK.gg if it was TinkerTools PRK.
  </p>
  <!-- tradeskill guide titles should be
   "How to make XXXXX" -->
  <h2>How to make Sentient Targeting Goggles</h2>
  <!-- LinkSelector is expecting the item id and item name
   if theres no name supplied then it will default to something like
  "TinkerTools Item Page" in the human readable text -->
  <p>
    This powerful HUD2 item was added at the tail end of season 1, along with the
    <LinkSelector :id="500016" :name="`Tattered copy of 'Wetware'`" /> that drops in the Subway. You
    won't need anything from the Subway, however everything needed to craft this piece can be found
    in Fair Trade. You'll want to set aside at least 5,000 credits to make this and expect to shop
    around for low QL parts.
  </p>
  <h2>Ingredients List</h2>
  <!-- IngredientsList is like TradeskillComponent,
   but displays up to 5 items. if theres less than 5
   items needed it will not show those extra empty slots
   if more than 5 items are needed, simply add more IngredientsList
   elements, with evenish quantities in each
   it does not have a tradeskillInfo prop, but i might
   add a similar source per item for more complicated shopping lists  -->
  <IngredientsList
    :firstId="137189"
    :secondId="29738"
    :thirdId="156020"
    :fourthId="154908"
    :fifthId="150918"
    :firstSrc="`targetingScope`"
    :secondSrc="`nightVisionGoggles`"
    :thirdSrc="`bioAnalyzingComputer`"
    :fourthSrc="`xu11Serum`"
    :fifthSrc="`nanoCircuitryWire`"
    :first="`Targeting Scope`"
    :second="`Night Vision Goggles`"
    :third="`Bio Analyzing Computer`"
    :fourth="`XU-11 Serum`"
    :fifth="`Nano Circuitry Wire`"
  />
  <p>
    Following the magazine, you'll need to buy a
    <LinkSelector :id="137189" :name="`Targeting Scope`" /> from Ranged Weapons Components in the
    tradeskill department. Then you'll need a
    <LinkSelector :id="29738" :name="`Night Vision Goggles`" /> from Basic Tools in the main store
    room.
  </p>
  <h2>Step 1:</h2>
  <!-- TradeskillComponent wants 3 item ids, icon paths,
   and human readable item names. tradeskillInfo can be left
   empty, but should at least have something like
   "This process requires no skills." !-->

  <!-- the icon paths are just the names of items in camel case
   Targeting Scope = targetingScope -->

  <!-- since file paths have limits with special characters like dashes,
   they are removed.  -->

  <!-- icons are stored under public/icons/guides/
   and are sourced from the prk portal  -->
  <TradeskillComponent
    :sourceId="`137189`"
    :targetId="`29738`"
    :resultId="`500017`"
    :sourceSrc="`targetingScope`"
    :targetSrc="`nightVisionGoggles`"
    :resultSrc="`targetingScopePrk`"
    :source="`Targeting Scope`"
    :target="`Night Vision Goggles`"
    :result="`Targeting Scope (PRK)`"
    :tradeskillInfo="`The Targeting Scope can be any QL. This process requires 100 in Computer Literacy.`"
  />
  <p>
    This leaves you with a different item also called
    <LinkSelector :id="500017" :name="`Targeting Scope`" /> and some vague instructions looking for
    an analyzer. The item your looking for is
    <LinkSelector :id="156020" :name="`Bio Analyzing Computer`" /> sold in Mechanical and Electrical
    Engineering Components found in the tradeskill department.
  </p>
  <p>
    The Bio Analyzing Computer is relatively expensive so you'll want to shop around for that part
    if credits are tight. At 500 CL, a QL 7 cost about 2,500.
  </p>
  <h2>Step 2:</h2>
  <TradeskillComponent
    :sourceId="`156020`"
    :targetId="`500017`"
    :resultId="`500018`"
    :sourceSrc="`bioAnalyzingComputer`"
    :targetSrc="`targetingScopePrk`"
    :resultSrc="`bioAnalyzingTargetingGoggles`"
    :source="`Bio Analyzing Computer`"
    :target="`Targeting Scope (PRK)`"
    :result="`Bio-Analyzing Targeting Goggles`"
    :tradeskillInfo="`The Bio Analyzing Computer can be any QL. This process requires 100 in Computer Literacy.`"
  />
  <p>
    You'll now have a <LinkSelector :id="500018" :name="`Bio-Analyzing Targeting Goggles`" /> which
    calls for a mystery serum. The serum is called
    <LinkSelector :id="154908" :name="`XU-11 Serum`" /> and can be found in Pharmacy and Chemistry
    Components next to the previous shop terminal.
  </p>
  <h2>Step 3:</h2>
  <TradeskillComponent
    :sourceId="`154908`"
    :targetId="`500018`"
    :resultId="`500019`"
    :sourceSrc="`xu11Serum`"
    :targetSrc="`bioAnalyzingTargetingGoggles`"
    :resultSrc="`activatedBioAnalyzingTargetingGoggles`"
    :source="`XU-11 Serum`"
    :target="`Bio-Analyzing Targeting Goggles`"
    :result="`Activated Bio-Analyzing Targeting Goggles`"
    :tradeskillInfo="`The XU-11 Serum can be any QL. This process requires 100 in Pharmacological Technology.`"
  />
  <p>
    You should now have a
    <LinkSelector :id="500019" :name="`Activated Bio-Analyzing Targeting Goggles`" />. The last step
    is more straight forward, since it lists the item needed in the description.
    <LinkSelector :id="150918" :name="`Nano Circuitry Wire`" />
    can be found in General Components.
  </p>
  <h2>Step 4:</h2>
  <TradeskillComponent
    :sourceId="`150918`"
    :targetId="`500019`"
    :resultId="`500015`"
    :sourceSrc="`nanoCircuitryWire`"
    :targetSrc="`activatedBioAnalyzingTargetingGoggles`"
    :resultSrc="`sentientTargetingGoggles`"
    :source="`Nano Circuitry Wire`"
    :target="`Activated Bio-Analyzing Targeting Goggles`"
    :result="`Sentient Targeting Goggles`"
    :tradeskillInfo="`The Nano Circuitry Wire can be any QL. This process requires 100 in Pharmacological Technology.`"
  />
  <p>
    Your <LinkSelector :id="500015" :name="`Sentient Targeting Goggles`" /> are now complete. Each
    step of the process and the product are NODROP, but all of the ingredients are not.
  </p>
  <p>
    The most notable modifier is the +15 critical increase. This scope is a must-have for any
    shotgun or rifle users as they regularly have high critical modifiers. It should be noted that
    weapons such as <LinkSelector :id="165168" :name="`Diamondine Kick Pistol`" /> which use shotgun
    and pistol will not be viable due to the -4,000 in all non-shotgun/rifle weapon skills. Burst is
    neither debuffed or buffed.
  </p>
  <GuideFooter />
</template>

<style scoped></style>
