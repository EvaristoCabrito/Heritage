$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$code = @'
using System; using System.Drawing; using System.Drawing.Imaging; using System.Drawing.Drawing2D; using System.IO;
public static class CropMaterials {
 public static void Run(string path,string dir) {
 string[] ids={"ironOre","copperOre","arsenicalCopperOre","tinOre","nativeCopper","meteoriteFragments","silverOre","goldOre","iron","steel","crucibleSteel","castIron","copper","arsenicalCopper","tin","bronze","meteoriteIron","silver","gold","marble"}; Directory.CreateDirectory(dir);
 using(var src=new Bitmap(path)) for(int n=0;n<20;n++) {int x0=n%5*src.Width/5,y0=n/5*src.Height/4,w=(n%5+1)*src.Width/5-x0,h=(n/5+1)*src.Height/4-y0; using(var tile=src.Clone(new Rectangle(x0,y0,w,h),PixelFormat.Format32bppArgb)) {bool[] seen=new bool[w*h],keep=new bool[w*h];int[] q=new int[w*h]; for(int i=0;i<w*h;i++){if(seen[i]||tile.GetPixel(i%w,i/w).A<16)continue;int head=0,tail=0;q[tail++]=i;seen[i]=true;while(head<tail){int p=q[head++],x=p%w,y=p/w;for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;int j=ny*w+nx;if(!seen[j]&&tile.GetPixel(nx,ny).A>=16){seen[j]=true;q[tail++]=j;}}}if(tail>=80)for(int j=0;j<tail;j++)keep[q[j]]=true;}int ax=w,ay=h,bx=-1,by=-1;for(int y=0;y<h;y++)for(int x=0;x<w;x++){if(!keep[y*w+x])tile.SetPixel(x,y,Color.Transparent);else{ax=Math.Min(ax,x);ay=Math.Min(ay,y);bx=Math.Max(bx,x);by=Math.Max(by,y);}}if(bx<0)throw new Exception(ids[n]);using(var dest=new Bitmap(512,512,PixelFormat.Format32bppArgb))using(var g=Graphics.FromImage(dest)){g.Clear(Color.Transparent);g.CompositingMode=CompositingMode.SourceCopy;g.InterpolationMode=InterpolationMode.HighQualityBicubic;int bw=bx-ax+1,bh=by-ay+1;float z=Math.Min(468f/bw,468f/bh),dw=bw*z,dh=bh*z;g.DrawImage(tile,new RectangleF((512-dw)/2,(512-dh)/2,dw,dh),new RectangleF(ax,ay,bw,bh),GraphicsUnit.Pixel);string f=Path.Combine(dir,ids[n]+"-photo-v01.png");if(File.Exists(f))throw new Exception("Already exists: "+f);dest.Save(f,ImageFormat.Png);}} }
 }
}
'@
Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
[CropMaterials]::Run((Resolve-Path 'public/art/material-icons-photoreal-v01.png').Path, (Join-Path (Get-Location) 'public/art/material-icons-individual-v01'))
